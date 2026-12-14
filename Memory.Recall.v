// Sample prior values before the active edge. Clear on an incorrect answer.
module recall(input clk,clear,accept,input [15:0] answer,
              output reg [15:0] last,older,output reg [1:0] valid);
  always @(posedge clk) begin
    if(clear) begin valid<=0; last<=0; older<=0; end
    else if(accept) begin
      older<=last; last<=answer; valid<={valid[0],1'b1};
    end
  end
endmodule
