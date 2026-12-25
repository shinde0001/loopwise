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
        std::cout << "debug: w=" << w << " run=" << run << " best=" << best << "\n";
    }
    std::cout << "debug: end, run=" << run << " best=" << best << "\n";
    return best;
}

int main() {
    std::cout << longest_calm({50, 10, 20}) << "\n";
    return 0;
}
