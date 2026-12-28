#include <iostream>
#include <vector>

struct Picture {
    std::vector<float> pixels;
    static inline int copies = 0;

    explicit Picture(int count) : pixels(count, 0.5f) {}
    Picture(const Picture& other) : pixels(other.pixels) { ++copies; }
};

float brightness_by_value(Picture picture) {
    float sum = 0.0f;
    for (float p : picture.pixels) {
        sum += p;
    }
    return sum / static_cast<float>(picture.pixels.size());
}

float brightness_by_reference(const Picture& picture) {
    float sum = 0.0f;
    for (float p : picture.pixels) {
        sum += p;
    }
    return sum / static_cast<float>(picture.pixels.size());
}

int main() {
    Picture picture(100'000);
    for (int i = 0; i < 30; ++i) {
        brightness_by_value(picture);
    }
    std::cout << "copies after 30 calls by value: " << Picture::copies << "\n";
    for (int i = 0; i < 30; ++i) {
        brightness_by_reference(picture);
    }
    std::cout << "copies after 30 more calls by reference: " << Picture::copies << "\n";
    return 0;
}
