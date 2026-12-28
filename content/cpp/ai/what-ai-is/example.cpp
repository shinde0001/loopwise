#include <iostream>
#include <vector>

constexpr int fine = 1;
constexpr int needs_check = 0;

int predict(int x, int cut) {
    return x < cut ? fine : needs_check;
}

int mistakes(const std::vector<int>& x, const std::vector<int>& y, int cut) {
    int wrong = 0;
    for (std::size_t i = 0; i < x.size(); ++i) {
        if (predict(x[i], cut) != y[i]) {
            ++wrong;
        }
    }
    return wrong;
}

int learn(const std::vector<int>& x, const std::vector<int>& y) {
    int best = 1;
    for (int cut = 2; cut <= 25; ++cut) {
        if (mistakes(x, y, cut) < mistakes(x, y, best)) {
            best = cut;
        }
    }
    return best;
}

int main() {
    const std::vector<int> x{5, 7, 6, 8, 12, 11, 14, 12};
    const std::vector<int> y{1, 1, 1, 1, 0, 0, 0, 0};
    const int by_hand = 12;
    const int learned = learn(x, y);
    std::cout << "by hand: cut " << by_hand << ", mistakes " << mistakes(x, y, by_hand) << "\n";
    std::cout << "learned: cut " << learned << ", mistakes " << mistakes(x, y, learned) << "\n";
    std::cout << "a new ride with shake 10: " << predict(10, learned) << "\n";
    return 0;
}
