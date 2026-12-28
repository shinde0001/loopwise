#include <iostream>
#include <vector>

int main() {
    std::vector<float> numbers{0.5f, 1.5f, 2.0f};
    float total = 0.0f;
    for (float n : numbers) {
        total += n;
    }
    std::cout << total << "\n";
    return 0;
}
