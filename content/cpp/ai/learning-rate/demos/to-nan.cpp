#include <cmath>
#include <iostream>

int main() {
    float weight = 0.0f;
    float loss = 0.0f;
    bool infinite = false;
    int step = 0;
    while (!std::isnan(loss)) {
        float miss = weight * 4.0f - 9.0f;
        loss = miss * miss;
        if (std::isinf(loss) && !infinite) {
            infinite = true;
            std::cout << "step " << step << ": the loss is infinite\n";
        }
        weight -= 0.15f * 2 * miss * 4.0f;
        step++;
    }
    std::cout << "step " << step - 1 << ": the loss is not a number any more\n";
    return 0;
}
