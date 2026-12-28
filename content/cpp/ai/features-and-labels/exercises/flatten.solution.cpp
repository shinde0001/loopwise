#include <array>
#include <iostream>
#include <string>
#include <vector>

// The user types a picture of 5 lines with 5 characters each: # is dark, . is white.
// Turn the picture into a list x of 25 numbers (1 for #, 0 for .), row by row, from the top left.
// Print "x = " and the 25 numbers, as five groups of five, and then "ink: N" with the count of ones.
int main() {
    std::array<std::string, 5> picture;
    for (std::string& row : picture) {
        std::cin >> row;
    }
    std::vector<int> x;
    int ink = 0;
    for (const std::string& row : picture) {
        for (char pixel : row) {
            x.push_back(pixel == '#' ? 1 : 0);
            if (pixel == '#') {
                ++ink;
            }
        }
    }
    std::cout << "x =";
    for (std::size_t i = 0; i < x.size(); ++i) {
        std::cout << (i % 5 == 0 ? " " : "") << x[i];
    }
    std::cout << "\nink: " << ink << "\n";
    return 0;
}
