#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<int, 3> days = {4, 8, 16};
    std::cout << std::fixed << std::setprecision(1);
    for (int count : days) {
        float sum = 0.0f;
        for (int i = 0; i < count; i++) {
            float miss = 1.0f;
            sum += miss * miss;
        }
        std::cout << std::setw(2) << count << " days: sum " << std::setw(4) << sum
                  << ", mean " << sum / static_cast<float>(count) << "\n";
    }
    return 0;
}
