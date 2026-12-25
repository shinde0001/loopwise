#include <iostream>
#include <type_traits>

int main() {
    using Given = const int&;
    using Plain = std::remove_cvref_t<Given>;
    std::cout << std::is_same_v<Plain, int> << " ";
    std::cout << std::is_same_v<Given, int> << " ";
    std::cout << std::is_reference_v<Given> << std::is_reference_v<Plain> << "\n";
    return 0;
}
