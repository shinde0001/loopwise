#include <iostream>

class Car {
public:
    explicit Car(int seats) : seats_(seats) {}
    int guests() const { return guests_; }

protected:
    void set_guests(int n) {
        if (n >= 0 && n <= seats_) {
            guests_ = n;
        }
    }

private:
    int seats_ = 0;
    int guests_ = 0;
};

class GoodsCar : public Car {
public:
    explicit GoodsCar(int seats) : Car(seats) {}
    void unload_all() { set_guests(0); }
};

int main() {
    GoodsCar g(2);
    g.unload_all();
    std::cout << g.guests() << "\n";
    return 0;
}
