#include <array>
#include <iostream>

template <typename T, std::size_t N = 10>
class History {
public:
    std::size_t capacity() const { return N; }

private:
    std::array<T, N> values_{};
};

int main() {
    History<int> wind;
    History<int, 60> minute;
    std::cout << wind.capacity() << " and " << minute.capacity() << "\n";
    return 0;
}
