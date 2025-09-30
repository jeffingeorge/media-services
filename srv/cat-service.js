import cds from '@sap/cds';
import xsenv from '@sap/xsenv';
import httpRequest from '@sap-cloud-sdk/http-client';
// import connectivity from '@sap-cloud-sdk/connectivity';

const logger = cds.log('media-log');
const oUAAService = xsenv.getServices({ xsuaa: { tag: 'xsuaa' } }).xsuaa;

export class mediaService extends cds.ApplicationService {
    init() {
        this.on('generatePDF', async (req) => {
            const oData = {
                "template":"userInfo",
                "name": "Alice Vander",
                "age": 30,
                "email": "alice@example.com",
                "address": {
                    "street": "123 Main St",
                    "city": "Springfield",
                    "state": "IL",
                    "zip": "62704"
                },
                "intro": "I’m a detail-oriented and motivated individual with a strong passion for learning and continuous improvement.\nI enjoy working on projects that allow me to combine creativity with problem-solving. Whether collaborating with a team or working independently, I always strive to deliver high-quality results.\n\n In my free time, I enjoy exploring new technologies, reading, and contributing to my local community."
            }

            try {
                // let oDestination = await connectivity.getDestination({ destinationName: 'pdf-api' });
                const oResponse = await httpRequest.executeHttpRequest(
                    { destinationName: 'pdf-api' },
                    {
                        method: 'POST',
                        url: 'generatePDF',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        data: oData,
                        responseType: 'arraybuffer' 
                    },
                    { fetchCsrfToken: false }
                );
                logger.info('PDF Generated:', oResponse.data);

                let res = req._?.res || req.res;
                req.res.setHeader('Content-Type','application/pdf');
                req.res.setHeader('Content-Disposition','attachment; filename="user.pdf"');
                // req.res.send(oResponse.data);
                console.log('PDF buffer size:', Buffer.byteLength(oResponse.data));
                console.log('Type of response.data:', typeof oResponse.data);

                if (oResponse.data instanceof ArrayBuffer) {
                    console.log('Response is binary data (ArrayBuffer)');
                } else if (Buffer.isBuffer(oResponse.data)) {
                    console.log('Response is a Buffer (Node.js binary)');
                } else if (typeof oResponse.data === 'string') {
                    console.log('Response is string (likely not binary)');
                }
                res.send(Buffer.from(oResponse.data)); 
            } catch (oError) {
                //Handle other error message
                logger.error('Error:', oError);
                req.reject(oError.status || oError.code, oError.message);
            }
        });
    }
}