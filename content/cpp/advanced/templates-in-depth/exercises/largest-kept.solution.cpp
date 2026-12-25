#include <array>
#include <iostream>

template <typename T, std::size_t N>
class History {
public:
    void add(T value) {
        values_[next_ % N] = value;
        ++next_;
    }
    std::size_t size() const { return next_ < N ? next_ : N; }
    T largest() const {
        T best = values_[0];
        for (std::size_t i = 1; i < size(); ++i) {
            if (values_[i] > best) {
                best = values_[i];
            }
        }
        return best;
    }

private:
    std::array<T, N> values_{};
    std::size_t next_ = 0;
};

int main() {
    History<int, 3> wind;
    int w = 0;
    while (std::cin >> w) {
        wind.add(w);
    }
    if (wind.size() == 0) {
        std::cout << "no readings\n";
    } else {
        std::cout << "kept " << wind.size() << ", largest " << wind.largest() << "\n";
    }
    return 0;
}
