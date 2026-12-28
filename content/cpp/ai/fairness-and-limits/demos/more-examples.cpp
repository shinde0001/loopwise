#include <array>
#include <iostream>
#include <random>
#include <string>
#include <vector>

using Picture = std::array<std::string, 5>;

struct Reference {
    Picture shape;
    int digit;
};

const Picture zero = {".###.", "#...#", "#...#", "#...#", ".###."};
const Picture one = {"..#..", ".##..", "..#..", "..#..", ".###."};
const Picture seven = {"#####", "....#", "...#.", "..#..", "..#.."};
const Picture seven_with_bar = {"####.", "..#..", "####.", "..#..", ".#..."};

int different_pixels(const Picture& a, const Picture& b) {
    int count = 0;
    for (std::size_t r = 0; r < a.size(); ++r) {
        for (std::size_t c = 0; c < a[r].size(); ++c) {
            count += a[r][c] != b[r][c];
        }
    }
    return count;
}

int read(const std::vector<Reference>& references, const Picture& card) {
    int best_digit = references[0].digit;
    int best_distance = different_pixels(references[0].shape, card);
    for (const Reference& reference : references) {
        int distance = different_pixels(reference.shape, card);
        if (distance < best_distance) {
            best_distance = distance;
            best_digit = reference.digit;
        }
    }
    return best_digit;
}

// A card as a visitor might write it: about 1 pixel in 10 is wrong.
Picture messy(const Picture& clean, std::mt19937& rng) {
    Picture card = clean;
    for (std::string& row : card) {
        for (char& pixel : row) {
            if (rng() % 10 == 0) {
                pixel = pixel == '#' ? '.' : '#';
            }
        }
    }
    return card;
}

int right_of(const std::vector<Reference>& references, const Picture& clean, int digit, int cards,
             std::mt19937& rng) {
    int right = 0;
    for (int i = 0; i < cards; ++i) {
        right += read(references, messy(clean, rng)) == digit;
    }
    return right;
}

int main() {
    for (int bars = 0; bars <= 1; ++bars) {
        std::vector<Reference> references = {{zero, 0}, {one, 1}, {seven, 7}};
        if (bars >= 1) {
            references.push_back({seven_with_bar, 7});
        }
        std::mt19937 rng(1);
        int without = right_of(references, seven, 7, 100, rng);
        int with = right_of(references, seven_with_bar, 7, 100, rng);
        std::cout << bars << " reference pictures with a bar: no bar " << without << " of 100, bar " << with
                  << " of 100\n";
    }
    return 0;
}
