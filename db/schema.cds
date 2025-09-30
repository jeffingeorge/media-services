namespace apps.media.db;
using { cuid, managed } from '@sap/cds/common';

entity attachments : cuid, managed {
  filename: String;
}