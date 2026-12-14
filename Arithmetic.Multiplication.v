// Two decimal digits per input. Four one-digit products and column reduction.
// Input and result use packed BCD. Each output column is normalized in base 10.
module decimal_mul(input [7:0] a,b, output [15:0] product);
  wire [6:0] ll=a[3:0]*b[3:0], hl=a[7:4]*b[3:0];
  wire [6:0] lh=a[3:0]*b[7:4], hh=a[7:4]*b[7:4];
  wire [7:0] tens=hl+lh+ll/10;
  wire [7:0] hundreds=hh+tens/10;
  assign product[3:0]=ll%10;
  assign product[7:4]=tens%10;
  assign product[11:8]=hundreds%10;
  assign product[15:12]=hundreds/10;
endmodule
