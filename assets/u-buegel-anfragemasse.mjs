// Inventory dimensions, width × leg length in mm. Enquiries only, not retail SKUs.
export const boltInquirySizes={
 M10:[[83,60],[103,60],[124,60],[62,80],[73,95],[72,100],[62,120],[73,125],[42,180],[42,280],[42,290],[42,320]],
 M12:[[45,90]]
};
export const inquiryKey=(thread,b,l)=>thread.toLowerCase()+'-'+b+'x'+l;
