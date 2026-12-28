#include <cmath>
#include <iostream>

int main() {
    const int low = 100;
    const int high = 400;
    int margin = 0;
    std::cin >> margin;
    int visitors = 0;
    float real = 0;
    int answered = 0;
    int wrong = 0;
    int person = 0;
    while (std::cin >> visitors >> real) {
        float p = 2.0f * static_cast<float>(visitors) / 100 + 1;
        if (visitors < low - margin || visitors > high + margin) {
            ++person;
            continue;
        }
        ++answered;
        if (std::fabs(p - real) > 1.0f) {
            ++wrong;
        }
    }
    std::cout << "answered " << answered << ", wrong " << wrong << ", person " << person << "\n";
    return 0;
}
