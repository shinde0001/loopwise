#include <iostream>
#include <string>
#include <vector>

std::string check(std::size_t needed, const std::vector<float>& picture) {
    if (picture.size() != needed) {
        return "refused: the model needs " + std::to_string(needed) + " numbers, got " +
               std::to_string(picture.size());
    }
    return "accepted";
}

int main() {
    std::vector<float> good{0.3f, 0.4f, 0.9f, 0.8f};
    std::vector<float> short_one{0.3f, 0.4f, 0.9f};
    std::vector<float> long_one{0.3f, 0.4f, 0.9f, 0.8f, 0.5f};
    std::cout << check(4, good) << "\n";
    std::cout << check(4, short_one) << "\n";
    std::cout << check(4, long_one) << "\n";
    return 0;
}
