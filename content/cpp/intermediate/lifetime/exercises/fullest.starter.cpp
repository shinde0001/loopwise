#include <iostream>

struct Cabin {
    int number_ = 0;
    int guests_ = 0;
    Cabin(int number, int guests) : number_(number), guests_(guests) {}
};

int main() {
    const Cabin* fullest = nullptr;
    int n = 0;
    int g = 0;
    while (std::cin >> n >> g) {
        Cabin c(n, g);
        if (fullest == nullptr || c.guests_ > fullest->guests_) {
            fullest = &c;
        }
    }
    if (fullest == nullptr) {
        std::cout << "No cabins\n";
    } else {
        std::cout << "Fullest: cabin " << fullest->number_ << " with " << fullest->guests_ << " guests\n";
    }
    return 0;
}
