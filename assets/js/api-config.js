/* إعدادات العدّاد الحقيقي لعدد الحجوزات.
   فاضي = مفيش عدّاد، وسكشن «عدد الحجوزات» مش بيظهر خالص (مفيش رقم وهمي).

   اختار واحد:

   (أ) Google Apps Script + Google Sheet
       window.CLINIC_API = { type: 'gas', url: 'https://script.google.com/macros/s/XXXX/exec' };

   (ب) Firebase Realtime Database (خطة مجانية)
       window.CLINIC_API = { type: 'firebase', db: 'https://xxxx-default-rtdb.firebaseio.com' };
*/
window.CLINIC_API = { type: '', url: '', db: '' };

/* عرض أول زيارة — غيّر الرقم هنا وبس، والشريط والتأكيد بيتغيروا معاه */
window.CLINIC_OFFER = {
  newCustomerPercent: 10,   /* نسبة الخصم — رقم واحد بيتغير في ثانية */
  showStrip: false          /* الشريط فوق الموقع: مقفول لحد ما الدكتور يقرر النسبة */
};
