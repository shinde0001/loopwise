// x is the wind in knots. y is 1 when the ferry was held at the pier.
fn memorised(train_x: &[u32], train_y: &[u32], wind: u32) -> u32 {
    for i in 0..train_x.len() {
        if train_x[i] == wind {
            return train_y[i];
        }
    }
    0
}

fn main() {
    let train_x = [5, 7, 6, 12, 11, 14];
    let train_y = [0, 0, 0, 1, 1, 1];
    let new_x = [8, 9, 13, 10];
    let new_y = [0, 1, 1, 1];

    let mut right_train = 0;
    for i in 0..train_x.len() {
        if memorised(&train_x, &train_y, train_x[i]) == train_y[i] {
            right_train += 1;
        }
    }
    let mut right_new = 0;
    for i in 0..new_x.len() {
        if memorised(&train_x, &train_y, new_x[i]) == new_y[i] {
            right_new += 1;
        }
    }
    println!("on the days it learned from: {} of {} right", right_train, train_x.len());
    println!("on new days: {} of {} right", right_new, new_x.len());
}
