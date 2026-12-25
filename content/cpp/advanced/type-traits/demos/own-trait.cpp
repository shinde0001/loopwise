#include <iostream>
#include <type_traits>

struct Wind {
    int read() const { return 62; }
};

struct Door {
    bool open() const { return true; }
};

template <typename T>
struct is_sensor : std::false_type {};

template <>
struct is_sensor<Wind> : std::true_type {};

template <typename T>
inline constexpr bool is_sensor_v = is_sensor<T>::value;

int main() {
    std::cout << is_sensor_v<Wind> << is_sensor_v<Door> << is_sensor_v<int> << "\n";
    return 0;
}
