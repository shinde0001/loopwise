#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    const std::array<double, 6> queue = {4.0, 8.0, 5.0, 9.0, 4.0, 6.0};
    double with_tomorrow = 0.0;
    double honest = 0.0;
    for (int day = 1; day < 5; day++) {
        double around = (queue[day - 1] + queue[day] + queue[day + 1]) / 3;
        double before = queue[day - 1];
        with_tomorrow += std::abs(around - queue[day]);
        honest += std::abs(before - queue[day]);
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "mean of three days, the day itself inside: wrong by " << with_tomorrow / 4 << " minutes\n";
    std::cout << "only the day before:                       wrong by " << honest / 4 << " minutes\n";
    return 0;
}
