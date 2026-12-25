#include <cassert>
#include <iostream>
#include <vector>

int longest_calm(const std::vector<int>& wind) {
    int best = 0;
    int run = 0;
    for (int w : wind) {
        if (w < 40) {
            run++;
        } else {
            run = 0;
        }
        if (run > best) {
            best = run;
        }
    }
    return best;
}

int main() {
    assert(longest_calm({}) == 0);
    assert(longest_calm({10}) == 1);
    assert(longest_calm({50, 10, 20}) == 2);
    assert(longest_calm({10, 50, 10, 20}) == 2);
    assert(longest_calm({10, 20, 30, 50, 10}) == 3);
    std::vector<int> last_night = {45, 52, 38, 30, 25, 20, 18, 15, 12, 10, 8, 9, 7, 6, 5, 4};
    std::cout << "last night: " << longest_calm(last_night) << "\n";
    return 0;
}
