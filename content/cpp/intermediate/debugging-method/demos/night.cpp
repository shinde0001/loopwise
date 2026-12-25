#include <iostream>
#include <vector>

int longest_calm(const std::vector<int>& wind) {
    int best = 0;
    int run = 0;
    for (int w : wind) {
        if (w < 40) {
            run++;
        } else {
            if (run > best) {
                best = run;
            }
            run = 0;
        }
    }
    return best;
}

int main() {
    std::vector<int> last_night = {45, 52, 38, 30, 25, 20, 18, 15, 12, 10, 8, 9, 7, 6, 5, 4};
    std::vector<int> night_before = {30, 25, 20, 45, 50, 55, 38, 61, 70, 66, 52, 48, 44, 41, 40, 47};
    std::cout << "last night: " << longest_calm(last_night) << "\n";
    std::cout << "the night before: " << longest_calm(night_before) << "\n";
    return 0;
}
