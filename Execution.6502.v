// Decoded binary-mode subset used by Mental Bench. One instruction per edge.
// PC, fetch, addressing and flags other than C and Z are outside this model.
module trace6502(input clk,reset,input [7:0] opcode,operand,
                 output reg [7:0] a,x,output reg c,z,output take_branch);
  wire [8:0] total={1'b0,a}+{1'b0,operand}+c;
  assign take_branch=opcode==8'hd0 && !z;
  always @(posedge clk) begin
    if(reset) begin a<=0; x<=0; c<=0; z<=0; end
    else case(opcode)
      8'ha9: begin a<=operand; z<=operand==0; end // LDA immediate
      8'ha2: begin x<=operand; z<=operand==0; end // LDX immediate
      8'h18: c<=0; // CLC
      8'h69: begin {c,a}<=total; z<=total[7:0]==0; end // ADC
      8'h49: begin a<=a^operand; z<=a==operand; end // EOR
      8'haa: begin x<=a; z<=a==0; end // TAX
      8'he8: begin x<=x+1'b1; z<=x==8'hff; end // INX
      8'hca: begin x<=x-1'b1; z<=x==1; end // DEX
      default: ; // BNE only drives take_branch
    endcase
  end
endmodule
