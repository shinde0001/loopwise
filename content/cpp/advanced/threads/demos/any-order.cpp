#include <iostream>
#include <thread>

void gate_a() {
    std::cout << "Gate A is open\n";
}

void gate_b() {
    std::cout << "Gate B is open\n";
}

int main() {
    std::thread a(gate_a);
    std::thread b(gate_b);
    a.join();
    b.join();
    return 0;
}
