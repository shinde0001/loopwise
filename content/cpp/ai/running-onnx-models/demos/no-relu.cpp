#include <algorithm>
#include <iostream>

// Two layers with one number each: first y = -2x, then z = 3y + 1.
float with_relu(float x) {
    float y = std::max(-2 * x, 0.0f);
    return 3 * y + 1;
}

float without_relu(float x) {
    float y = -2 * x;
    return 3 * y + 1;
}

int main() {
    for (float x : {-1.0f, 0.0f, 1.0f, 2.0f}) {
        std::cout << "x = " << x << "  with relu: " << with_relu(x) << "  without: " << without_relu(x)
                  << "  one layer -6x+1: " << -6 * x + 1 << "\n";
    }
    return 0;
}
