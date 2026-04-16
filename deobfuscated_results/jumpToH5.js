(function () {
    const userAgent = navigator.userAgent.toLowerCase();
    const skipPath = ['/platform/announcement.html'];
    if (/mobile/i.test(userAgent) && /ipad/i.test(userAgent) === false) {
        const urlStr = window.location.pathname;
        ;
        if (urlStr.indexOf('payResult') > -1) {
            const search = window.location.search.substr(1);
            const queryArr = [...search && search.split('&')];
            if (search.indexOf('noTitleBar') < 0) {
                queryArr.push('noTitleBar=1');
            }
            window.location.replace(`${ '//mall.bilibili.com/neul-next/ticket' }/payResult.html?${ queryArr.join('&') }`);
        } else {
            if (skipPath.indexOf(location.pathname) > -1) {
                return null;
            } else {
                if (location.search) {
                    if (location.search.indexOf('noTitleBar=1') !== -1) {
                        window.location.href = `/m${ location.pathname }${ location.search }`;
                    } else {
                        window.location.href = `/m${ location.pathname }${ location.search }&noTitleBar=1`;
                    }
                } else {
                    window.location.href = `/m${ location.pathname }?noTitleBar=1`;
                }
            }
        }
    }
    return null;
}());