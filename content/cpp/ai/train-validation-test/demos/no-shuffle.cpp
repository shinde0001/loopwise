#include <iostream>
#include <vector>

void show(const char* name, const std::vector<int>& labels, int from, int to) {
    std::cout << name << ":";
    for (int i = from; i < to; ++i) {
        std::cout << " " << labels[i];
    }
    std::cout << "\n";
}

int main() {
    // The rides were written down tower by tower: fine, then worn, then cracked.
    const std::vector<int> labels{0, 0, 0, 1, 1, 1, 2, 2, 2, 2};
    show("train", labels, 0, 6);
    show("validation", labels, 6, 8);
    show("test", labels, 8, 10);
    return 0;
}
