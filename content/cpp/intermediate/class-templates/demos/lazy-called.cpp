#include <iostream>
#include <vector>

struct Car {
    int number = 0;
};

template <typename T>
class Recent {
public:
    void add(const T& value) { items_.push_back(value); }
    std::size_t size() const { return items_.size(); }
    T largest() const {
        T best = items_.at(0);
        for (const T& v : items_) {
            if (best < v) {
                best = v;
            }
        }
        return best;
    }

private:
    std::vector<T> items_;
};

int main() {
    Recent<Car> cars;
    cars.add(Car{4});
    cars.add(Car{7});
    std::cout << cars.size() << " cars\n";
    std::cout << cars.largest().number << "\n";
    return 0;
}
