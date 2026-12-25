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
    T latest() const { return values_[(next_ - 1) % N]; }

private:
    std::array<T, N> values_{};
    std::size_t next_ = 0;
};

int main() {
    History<int, 3> wind;
    for (int w : {40, 55, 62, 48}) {
        wind.add(w);
    }
    std::cout << "Wind: " << wind.latest() << ", kept " << wind.size() << "\n";
    History<double, 5> temperature;
    temperature.add(-2.5);
    std::cout << "Temperature: " << temperature.latest() << ", kept " << temperature.size() << "\n";
    return 0;
}
