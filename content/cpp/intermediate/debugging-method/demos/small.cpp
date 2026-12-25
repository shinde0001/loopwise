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
    std::cout << longest_calm({10}) << "\n";
    std::cout << longest_calm({10, 50}) << "\n";
    return 0;
}
