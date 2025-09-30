using apps.media.db as db from '../db/schema';

service mediaService {
    function generatePDF() returns Binary @requires: 'anonymous';
}
