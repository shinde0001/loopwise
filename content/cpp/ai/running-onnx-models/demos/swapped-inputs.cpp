#include <iostream>
#include <vector>

// One node of the ice model: how bright are the two rope patches?
float rope_brightness(const std::vector<float>& picture) {
    return picture[2] + picture[3] - 0.5f;
}

int main() {
    std::vector<float> right_order{0.3f, 0.4f, 0.9f, 0.8f};
    std::vector<float> rope_first{0.9f, 0.8f, 0.3f, 0.4f};
    std::cout << "sky, sky, rope, rope: " << rope_brightness(right_order) << "\n";
    std::cout << "rope, rope, sky, sky: " << rope_brightness(rope_first) << "\n";
    return 0;
}
