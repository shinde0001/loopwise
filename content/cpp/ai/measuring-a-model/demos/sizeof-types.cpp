#include <cstdint>
#include <iostream>

int main() {
    std::size_t parameters = 2642;
    std::cout << "float:  " << sizeof(float) << " bytes each, " << parameters * sizeof(float) << " in all\n";
    std::cout << "double: " << sizeof(double) << " bytes each, " << parameters * sizeof(double) << " in all\n";
    std::cout << "int8:   " << sizeof(std::int8_t) << " byte each,  " << parameters * sizeof(std::int8_t) << " in all\n";
    return 0;
}
