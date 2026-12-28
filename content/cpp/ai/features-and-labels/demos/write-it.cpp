#include <array>
#include <iostream>
#include <string>

int main() {
    const std::array<std::string, 5> picture{"#...#", "#...#", "#...#", "##.##", "#####"};
    int ink = 0;
    bool first = true;
    for (const std::string& row : picture) {
        std::cout << (first ? "" : " ");
        first = false;
        for (char pixel : row) {
            std::cout << (pixel == '#' ? 1 : 0);
            if (pixel == '#') {
                ++ink;
            }
        }
    }
    std::cout << "\nink: " << ink << "\n";
    return 0;
}
