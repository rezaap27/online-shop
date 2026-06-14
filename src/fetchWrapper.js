export const fetchWrapper = {
  get,
  post,
  put,
  patch,
  delete: _delete,
};

function get(url) {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-cache",
    },
  };
  return fetch(url, requestOptions);
}

function post(url, body) {
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-cache",
    },
    body: JSON.stringify(body),
  };
  return fetch(url, requestOptions);
}

function put(url, body) {
  const requestOptions = {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-cache",
    },
    body: JSON.stringify(body),
  };
  return fetch(url, requestOptions);
}

function patch(url, body) {
  const requestOptions = {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-cache",
    },
    body: JSON.stringify(body),
  };
  return fetch(url, requestOptions);
}

function _delete(url) {
  const requestOptions = {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-cache",
    },
  };
  return fetch(url, requestOptions);
}
