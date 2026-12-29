fn main() {
    let ks = [12, 8, 5, 3, 2, 1];
    let training = [10.89, 4.34, 2.27, 1.29, 0.91, 0.00];
    let validation = [10.23, 4.19, 1.75, 1.46, 1.83, 3.16];
    let mut best = 0;
    for i in 1..6 {
        if validation[i] < validation[best] {
            best = i;
        }
    }
    println!("choose k = {}, validation {:.2}", ks[best], validation[best]);
    println!("its training loss is {:.2}", training[best]);
}
