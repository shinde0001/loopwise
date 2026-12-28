#include <iostream>
#include <limits>
#include <vector>

int best_place(const std::vector<float>& v) {
    int best = 0;
    for (std::size_t i = 1; i < v.size(); ++i) {
        if (v[i] < v[static_cast<std::size_t>(best)]) {
            best = static_cast<int>(i);
        }
    }
    return best;
}

int main() {
    const float nan = std::numeric_limits<float>::quiet_NaN();
    std::vector<float> losses = {nan, 0.40f, 0.07f};
    std::cout << "chosen: number " << best_place(losses) << "\n";
    std::cout << std::boolalpha << "0.07 < NaN is " << (losses[2] < losses[0]) << "\n";
    return 0;
}
