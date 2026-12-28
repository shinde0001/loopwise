#include <iostream>

int main() {
    int side = 0;
    int filter = 0;
    std::cin >> side >> filter;

    if (filter < 1 || filter > side) {
        std::cout << "The filter does not fit\n";
        return 0;
    }
    int out_side = side - filter + 1;
    int positions = out_side * out_side;
    int pixels = side * side;
    std::cout << "Positions: " << positions << "\n";
    std::cout << "Filter: " << filter * filter + 1 << " parameters, " << positions * filter * filter << " multiply-adds\n";
    std::cout << "Dense: " << pixels * positions + positions << " parameters, " << pixels * positions << " multiply-adds\n";
    return 0;
}
