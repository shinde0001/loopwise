#include <array>
#include <iostream>
#include <string>
#include <vector>

constexpr int side = 5;
constexpr int inputs = side * side;

std::vector<float> picture_to_x(const std::array<std::string, side>& picture) {
    std::vector<float> x;
    for (const std::string& row : picture) {
        for (char pixel : row) {
            x.push_back(pixel == '#' ? 1.0f : 0.0f);
        }
    }
    return x;
}

int main() {
    const std::array<std::array<std::string, side>, 3> pictures{{
        {"#...#", "#...#", "#...#", "#...#", "#####"},
        {"#...#", "#...#", "#...#", "##.##", "#####"},
        {"#...#", "#...#", "#...#", "#...#", "##.##"},
    }};
    const std::array<std::string, 3> names{"fine", "worn", "cracked"};

    for (std::size_t label = 0; label < pictures.size(); ++label) {
        const std::vector<float> x = picture_to_x(pictures[label]);
        std::cout << "x =";
        for (std::size_t f = 0; f < x.size(); ++f) {
            std::cout << (f % side == 0 ? " " : "") << x[f];
        }
        std::cout << "  y = " << label << " (" << names[label] << ")\n";
    }
    std::cout << "features per picture: " << inputs << "\n";
    return 0;
}
