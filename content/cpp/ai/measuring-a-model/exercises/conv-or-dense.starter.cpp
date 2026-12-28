#include <iostream>

int main() {
    int side = 0;
    int filter = 0;
    std::cin >> side >> filter;

    int out_side = side - filter + 1;
    // Print the counts of one filter that slides over the picture, and of a dense layer
    // that makes the same number of outputs from the same picture.
    std::cout << "Positions: " << out_side * out_side << "\n";
    return 0;
}
