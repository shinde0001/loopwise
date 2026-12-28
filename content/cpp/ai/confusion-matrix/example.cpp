#include <array>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

using Picture = std::array<std::string, 5>;

const std::array<Picture, 3> models{{
    {".###.", "#...#", "#...#", "#...#", ".###."},
    {"..#..", ".##..", "..#..", "..#..", ".###."},
    {"#####", "....#", "...#.", "..#..", "..#.."},
}};
const std::vector<Picture> pictures{
    {".###.", "#...#", "#...#", "#...#", "####."},
    {".##..", "#..#.", "#...#", "#...#", ".###."},
    {"..##.", ".#..#", "#...#", "#..#.", ".##.."},
    {".###.", "....#", "...#.", "...#.", ".##.."},
    {"..#..", "..#..", "..#..", "..#..", "..#.."},
    {"..#..", ".##..", "..#..", "..#..", "..#.."},
    {".###.", "...#.", "...#.", "..#..", "..#.."},
    {"...#.", "..##.", ".#.#.", "...#.", "...#."},
    {"#####", "....#", "....#", "...#.", "...#."},
    {"####.", "...#.", "..#..", "..#..", ".#..."},
    {"#####", "#...#", "...#.", "..#..", "..#.."},
    {".####", "....#", "...#.", ".###.", "..#.."},
};
const std::vector<int> y{0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2};

int different_pixels(const Picture& a, const Picture& b) {
    int count = 0;
    for (std::size_t r = 0; r < a.size(); ++r) {
        for (std::size_t c = 0; c < a[r].size(); ++c) {
            count += a[r][c] != b[r][c];
        }
    }
    return count;
}

int main() {
    std::array<std::array<int, 3>, 3> matrix{};
    const std::array<int, 3> digits{0, 1, 7};
    for (std::size_t i = 0; i < pictures.size(); ++i) {
        std::size_t p = 0;
        for (std::size_t k = 1; k < models.size(); ++k) {
            if (different_pixels(pictures[i], models[k]) < different_pixels(pictures[i], models[p])) {
                p = k;
            }
        }
        ++matrix[y[i]][p];
    }
    std::cout << "        0  1  7  (answer)\n";
    for (std::size_t k = 0; k < 3; ++k) {
        std::cout << "true " << digits[k] << " " << std::setw(2) << matrix[k][0] << " " << std::setw(2) << matrix[k][1] << " " << std::setw(2) << matrix[k][2] << "\n";
    }
    return 0;
}
