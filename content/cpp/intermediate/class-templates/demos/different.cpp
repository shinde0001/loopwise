#include <vector>

template <typename T>
class Recent {
public:
    void add(const T& value) { items_.push_back(value); }

private:
    std::vector<T> items_;
};

int main() {
    Recent<int> wind;
    Recent<double> temperatures;
    wind.add(30);
    temperatures = wind;
    return 0;
}
