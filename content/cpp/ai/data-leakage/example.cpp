#include <array>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

constexpr int inputs = 25;
constexpr int cards = 60;
constexpr int records = 2 * cards;
constexpr int test_size = 40;

struct Photo {
    int card;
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

std::vector<Photo> make_photos() {
    std::vector<Photo> all;
    for (int c = 0; c < cards; c++) {
        Photo first{c, digits[c % 3], {}};
        for (int i = 0; i < inputs; i++) {
            first.x[i] = shapes[c % 3][i] == '#';
            if (random_below(100) < 30) {
                first.x[i] = 1 - first.x[i];
            }
        }
        Photo second = first;
        int spot = random_below(inputs);
        second.x[spot] = 1 - first.x[spot];
        all.push_back(first);
        all.push_back(second);
    }
    return all;
}

int nearest_label(const std::vector<Photo>& all, const std::vector<int>& is_test,
                  const std::array<int, inputs>& x) {
    int smallest = inputs + 1;
    int answer = -1;
    for (int r = 0; r < records; r++) {
        int difference = 0;
        for (int i = 0; i < inputs; i++) {
            difference += all[r].x[i] != x[i];
        }
        if (is_test[r] == 0 && difference < smallest) {
            smallest = difference;
            answer = all[r].label;
        }
    }
    return answer;
}

int count_right(const std::vector<Photo>& all, const std::vector<int>& is_test) {
    int right = 0;
    for (int r = 0; r < records; r++) {
        if (is_test[r] == 1) {
            right += nearest_label(all, is_test, all[r].x) == all[r].label;
        }
    }
    return right;
}

int main() {
    std::vector<Photo> all = make_photos();
    std::vector<int> order(records);
    std::vector<int> mixed(records, 0);
    std::vector<int> by_card(records, 0);

    for (int r = 0; r < records; r++) {
        order[r] = r;
        by_card[r] = all[r].card >= cards - test_size / 2;
    }
    for (int r = records - 1; r > 0; r--) {
        int j = random_below(r + 1);
        std::swap(order[r], order[j]);
    }
    for (int i = 0; i < test_size; i++) {
        mixed[order[i]] = 1;
    }

    std::cout << "photos shuffled:     " << count_right(all, mixed) << " of " << test_size << " right\n";
    std::cout << "cards kept together: " << count_right(all, by_card) << " of " << test_size << " right\n";
    return 0;
}
