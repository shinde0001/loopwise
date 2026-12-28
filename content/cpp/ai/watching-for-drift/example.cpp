#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr int days = 5;
constexpr int weeks = 5;
constexpr float limit = 1.0f;

using Week = std::array<float, days>;

const Week training = {250, 220, 280, 240, 260};
const std::array<Week, weeks> log_of_visitors = {{
    {255, 235, 270, 245, 250},
    {240, 262, 248, 271, 229},
    {268, 259, 281, 262, 270},
    {290, 284, 301, 279, 296},
    {305, 311, 298, 316, 310},
}};
const std::array<int, weeks> not_sure = {3, 5, 6, 14, 19};

float mean(const Week& v) {
    float sum = 0;
    for (float value : v) {
        sum += value;
    }
    return sum / days;
}

float spread(const Week& v) {
    float m = mean(v);
    float sum = 0;
    for (float value : v) {
        sum += (value - m) * (value - m);
    }
    return std::sqrt(sum / days);
}

int main() {
    const float usual = mean(training);
    const float usual_spread = spread(training);
    const int usual_not_sure = 4;
    int in_a_row = 0;
    std::cout << std::fixed << std::setprecision(0) << "training: mean " << usual << ", spread "
              << usual_spread << ", not sure " << usual_not_sure << " of 100\n";
    for (int w = 0; w < weeks; ++w) {
        float moved = std::fabs(mean(log_of_visitors[w]) - usual) / usual_spread;
        bool strange = moved > limit || not_sure[w] > 2 * usual_not_sure;
        in_a_row = strange ? in_a_row + 1 : 0;
        std::cout << std::setprecision(0) << "week " << w + 1 << ": mean " << mean(log_of_visitors[w])
                  << std::setprecision(2) << ", moved " << moved << ", not sure " << std::setw(2)
                  << not_sure[w];
        std::cout << (in_a_row >= 2 ? "  ALARM" : strange ? "  strange" : "") << "\n";
    }
    return 0;
}
