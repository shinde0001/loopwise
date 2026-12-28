#include <iostream>

int main() {
    // A picture of 8 x 8 numbers. A filter of 3 x 3 slides over it, one step at a time.
    int side = 8;
    int filter = 3;
    int out_side = side - filter + 1;
    int positions = out_side * out_side;

    int conv_parameters = filter * filter + 1;
    int conv_multiplications = positions * filter * filter;
    int dense_parameters = side * side * positions + positions;
    int dense_multiplications = side * side * positions;

    std::cout << "positions of the filter: " << positions << "\n";
    std::cout << "filter:  " << conv_parameters << " parameters, " << conv_multiplications << " multiply-adds\n";
    std::cout << "dense:   " << dense_parameters << " parameters, " << dense_multiplications << " multiply-adds\n";
    return 0;
}
