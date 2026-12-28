#include <array>
#include <iostream>
#include <string>
#include <vector>

constexpr int inputs = 25;
constexpr int cards = 60;
constexpr int train_size = 40;

struct Photo {
    int rack;
    int label;
    std::array<int, inputs> x;
};

const std::array<std::string, 3> shapes = {
    ".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."};
const std::array<int, 3> digits = {0, 1, 7};
unsigned seed = 1;

int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return static_cast<int>((seed >> 16) & 0x7fff) % n;
}

// The nearest training photo. A different rack counts like 10 pixels per rack.
int predict(const std::vector<Photo>& all, const Photo& wanted, bool use_rack) {
    int smallest = 1000;
    int answer = -1;
    for (int r = 0; r < train_size; r++) {
        int difference = 0;
        for (int i = 0; i < inputs; i++) {
            difference += all[r].x[i] != wanted.x[i];
        }
        if (use_rack) {
            int apart = all[r].rack - wanted.rack;
            difference += 10 * (apart < 0 ? -apart : apart);
        }
        if (difference < smallest) {
            smallest = difference;
            answer = all[r].label;
        }
    }
    return answer;
}

int main() {
    std::vector<Photo> all(cards);
    for (int c = 0; c < cards; c++) {
        all[c].label = digits[c % 3];
        all[c].rack = c % 3 + 1;  // the control room sorts the cards by digit
        for (int i = 0; i < inputs; i++) {
            int ink = shapes[c % 3][i] == '#';
            all[c].x[i] = random_below(100) < 30 ? 1 - ink : ink;
        }
    }
    int pixels = 0;
    int with_rack = 0;
    int in_use = 0;
    for (int c = train_size; c < cards; c++) {
        Photo fresh = all[c];
        pixels += predict(all, fresh, false) == fresh.label;
        with_rack += predict(all, fresh, true) == fresh.label;
        fresh.rack = 0;  // a new card is not in a rack yet
        in_use += predict(all, fresh, true) == fresh.label;
    }
    std::cout << "test, pixels only:          " << pixels << " of 20 right\n";
    std::cout << "test, with the rack number: " << with_rack << " of 20 right\n";
    std::cout << "in use, not in a rack yet:  " << in_use << " of 20 right\n";
    return 0;
}
