// $M principal, whole percent. Keep exact units of $10,000 through the product.
// 10 bits x 7 bits. Valid principal 0..1023, rate 0..100.
module money_percent(input [9:0] millions, input [6:0] rate,
                     output [9:0] whole_millions, output [6:0] hundredths);
  wire [16:0] scaled=millions*rate;
  assign whole_millions=scaled/100;
  assign hundredths=scaled%100;
endmodule
