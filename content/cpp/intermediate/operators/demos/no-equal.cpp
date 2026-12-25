#include <iostream>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

private:
    int number_ = 0;
    int seats_ = 1;
};

int main() {
    Cabin a(4, 40);
    Cabin b(4, 40);
    if (a == b) {
        std::cout << "The same cabin\n";
    }
    return 0;
}
