#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

constexpr int window = 4;

int main() {
    const float usual = 250;
    const float spread = 20;
    const float limit = 1.0f;
    const std::vector<float> days = {245, 260, 390, 240, 255, 270, 275, 285, 290, 300};
    std::array<float, window> last = {};
    float sum = 0;
    std::cout << std::fixed << std::setprecision(2);
    for (std::size_t i = 0; i < days.size(); ++i) {
        sum -= last[i % window];
        last[i % window] = days[i];
        sum += days[i];
        if (i + 1 < window) {
            continue;
        }
        float moved = std::fabs(sum / window - usual) / spread;
        std::cout << "day " << std::setw(2) << i + 1 << ": mean of the last " << window << " is "
                  << sum / window << ", moved " << moved << (moved > limit ? "  strange" : "") << "\n";
    }
    return 0;
}
