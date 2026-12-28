from sklearn.metrics import mean_absolute_error, mean_squared_error

y = [200, 310, 150, 420, 260]
p = [210, 290, 160, 380, 270]
print("MAE:", mean_absolute_error(y, p))
print("MSE:", mean_squared_error(y, p))
print("RMSE:", round(mean_squared_error(y, p) ** 0.5, 2))
