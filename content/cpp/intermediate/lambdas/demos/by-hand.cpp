#include <iostream>

struct TooWindy {
    int limit_ = 0;
    bool operator()(int w) const {
        return w > limit_;
    }
};

int main() {
    TooWindy by_hand{50};
    auto lambda = [limit = 50](int w) { return w > limit; };
    std::cout << by_hand(55) << " " << lambda(55) << "\n";
    return 0;
}
