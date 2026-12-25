#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

Cabin* order_cabin(int number) {
    Cabin* c = new Cabin(number);
    std::cout << "Cabin " << number << " ordered\n";
    return c;
}

int main() {
    Cabin on_stack(1);
    Cabin* on_heap = order_cabin(2);
    std::cout << "Cabin " << on_heap->number_ << " is on the heap\n";
    delete on_heap;
    std::cout << "End of main\n";
    return 0;
}
