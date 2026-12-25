#include <array>
#include <iostream>

template <typename T, std::size_t N>
class History {
public:
    void add(T value) {
        values_[next_ % N] = value;
        ++next_;
    }
private:
    std::array<T, N> values_{};
    std::size_t next_ = 0;
};

int main() {
    History<int, 3> wind;
    History<int, 4> other;
    other = wind;
    std::cout << "copied\n";
    return 0;
}
