#include <iostream>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}
    int number() {
        return number_;
    }

private:
    int number_ = 0;
    int seats_ = 0;
};

int main() {
    Cabin c;
    std::cout << c.number() << "\n";
    return 0;
}
