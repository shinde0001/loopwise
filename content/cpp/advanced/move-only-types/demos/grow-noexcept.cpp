#include <iostream>
#include <vector>

struct Sign {
    int number_ = 0;
    explicit Sign(int number) : number_(number) {}
    Sign(const Sign& other) : number_(other.number_) { std::cout << "copy " << number_ << "\n"; }
    Sign(Sign&& other) noexcept : number_(other.number_) { std::cout << "move " << number_ << "\n"; }
};

int main() {
    std::vector<Sign> signs;
    for (int i = 1; i <= 3; ++i) {
        std::cout << "add " << i << "\n";
        signs.emplace_back(i);
    }
    return 0;
}
