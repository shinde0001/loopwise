#include <iomanip>
#include <iostream>

// The model of the lesson: scaling 250 and 100, weight 2, bias 6.
float predict(int visitors) {
    float x = (static_cast<float>(visitors) - 250) / 100;
    return 2 * x + 6;
}

int main() {
    int low = 0;
    int high = 0;
    int margin = 0;
    std::cin >> low >> high >> margin;
    int visitors = 0;
    std::cout << std::fixed << std::setprecision(1);
    while (std::cin >> visitors) {
        if (visitors < low - margin || visitors > high + margin) {
            std::cout << visitors << ": a person looks at it\n";
        } else {
            std::cout << visitors << ": " << predict(visitors) << " minutes\n";
        }
    }
    return 0;
}
