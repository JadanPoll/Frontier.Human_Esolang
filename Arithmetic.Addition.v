// Packed BCD, least significant digit first. Inputs must contain valid digits.
module decimal_add #(parameter N=4)(
  input [4*N-1:0] a,b, output [4*N-1:0] sum,
  output [N-1:0] g,p,carry
);
  wire [N:0] c;
  assign c[0]=0;
  genvar i;
  generate for(i=0;i<N;i=i+1) begin: digit
    wire [4:0] raw = {1'b0,a[4*i+:4]} + {1'b0,b[4*i+:4]};
    assign g[i]=raw>=10;
    assign p[i]=raw==9;
    assign c[i+1]=g[i] | (p[i] & c[i]);
    wire [4:0] total=raw+c[i];
    assign sum[4*i+:4]=c[i+1] ? total-10 : total;
    assign carry[i]=c[i+1];
  end endgenerate
endmodule
