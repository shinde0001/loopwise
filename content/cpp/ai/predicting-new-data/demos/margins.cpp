#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

struct Day {
    int visitors;
    float real;
};

int main() {
    // Eight new days, made up for this lesson: the real queue grows slower than the line when the second gate opens.
    const std::vector<Day> days = {{80, 2.6f}, {150, 4.1f}, {250, 6.0f}, {350, 8.1f},
                                   {450, 9.6f}, {550, 10.4f}, {700, 11.9f}, {900, 13.0f}};
    const int low = 100;
    const int high = 400;
    std::cout << "margin  answered  wrong  to a person\n";
    for (int margin : {0, 50, 150, 300, 600}) {
        int answered = 0;
        int wrong = 0;
        int person = 0;
        for (const Day& d : days) {
            if (d.visitors < low - margin || d.visitors > high + margin) {
                ++person;
                continue;
            }
            ++answered;
            float p = 2.0f * static_cast<float>(d.visitors) / 100 + 1;
            if (std::fabs(p - d.real) > 1.0f) {
                ++wrong;
            }
        }
        std::cout << std::setw(6) << margin << std::setw(10) << answered << std::setw(7) << wrong << std::setw(13) << person << "\n";
    }
    return 0;
}
